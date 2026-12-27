<h1>
  <a href="https://leetcode.com/problems/traffic-signal-color/"> 3894. Traffic Signal Color </a>
</h1>
<img src="https://img.shields.io/badge/Difficulty-Easy-greenlight" alt="Difficulty: Easy" />
<img src="https://img.shields.io/badge/Topics-Math%2C%20String%2C%20Simulation-blue" alt="Topics: Math, String, Simulation" />

<hr />

<p>You are given an integer <code>timer</code> representing the remaining time (in seconds) on a traffic signal.</p>

<p>The signal follows these rules:</p>

<ul>
	<li>If <code>timer == 0</code>, the signal is <code>&quot;Green&quot;</code></li>
	<li>If <code>timer == 30</code>, the signal is <code>&quot;Orange&quot;</code></li>
	<li>If <code>30 &lt; timer &lt;= 90</code>, the signal is <code>&quot;Red&quot;</code></li>
</ul>

<p>Return the current state of the signal. If none of the above conditions are met, return <code>&quot;Invalid&quot;</code>.</p>

<p>&nbsp;</p>

<p><strong class="example">Example 1:</strong></p>

<pre>
<strong>Input:</strong> timer = 60
<strong>Output:</strong> &quot;Red&quot;
<strong>Explanation:</strong>
Since <code>timer = 60</code>, and <code>30 &lt; timer &lt;= 90</code>, the answer is <code>&quot;Red&quot;</code>.
</pre>

<p><strong class="example">Example 2:</strong></p>

<pre>
<strong>Input:</strong> timer = 5
<strong>Output:</strong> &quot;Invalid&quot;
<strong>Explanation:</strong>
Since <code>timer = 5</code>, it does not satisfy any of the given conditions, the answer is <code>&quot;Invalid&quot;</code>.
</pre>

<p>&nbsp;</p>

<p><strong>Constraints:</strong></p>

<ul>
	<li><code>0 &lt;= timer &lt;= 1000</code></li>
</ul>
